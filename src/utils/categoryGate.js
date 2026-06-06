export const CATEGORY_GATE = "CATEGORY_GATE";
export const TABLE = "TABLE";

export const CATEGORY_GATE_QUESTIONS = {
  "Digital Advertising": "Have you done Digital Advertising?",
  "Social Media & Content Marketing":
    "Have you done Social Media & Content Marketing?",
  "Website & Conversion Optimization":
    "Have you done Website & Conversion Optimization?",
  "Email & Automation": "Have you done Email & Automation?",
  "Partnerships & Collaborations":
    "Have you done Partnerships & Collaborations?",
  "Events & Offline Marketing": "Have you done Events & Offline Marketing?",
  "PR & Media": "Have you done PR & Media?",
  "Customer Engagement & Retention":
    "Have you done Customer Engagement & Retention?",
  "Marketing Foundation & Strategy":
    "Have you done Marketing Foundation & Strategy?",
  "Lead Generation & Sales": "Have you done Lead Generation & Sales?",
  "Digital Marketing": "Have you done Digital Marketing?",
  "Customer Relationship Management":
    "Have you done Customer Relationship Management?",
};

// Flat BINARY/RANGE questions only expose questionCategoryId (9–12) without categoryName.
export const CATEGORY_NAMES_BY_ID = {
  1: "Digital Advertising",
  2: "Social Media & Content Marketing",
  3: "Website & Conversion Optimization",
  4: "Email & Automation",
  5: "Partnerships & Collaborations",
  6: "Events & Offline Marketing",
  7: "PR & Media",
  8: "Customer Engagement & Retention",
  9: "Marketing Foundation & Strategy",
  10: "Lead Generation & Sales",
  11: "Digital Marketing",
  12: "Customer Relationship Management",
};

function readQuestionCategoryFromItem(item) {
  if (item?.questionCategory) return item.questionCategory;
  if (item?.questions?.[0]?.questionCategory) {
    return item.questions[0].questionCategory;
  }
  if (item?.questionCategoryId != null || item?.categoryName) {
    return {
      id: item.questionCategoryId,
      categoryName: item.categoryName,
    };
  }
  return null;
}

function mergeCategoryInfo(existing, next) {
  if (!next) return existing;
  if (!existing) return { ...next };

  return {
    id: next.id ?? existing.id,
    uuid: next.uuid ?? existing.uuid,
    categoryName: next.categoryName || existing.categoryName,
    question: next.question || existing.question,
  };
}

export function buildCategoryRegistry(list) {
  const byKey = {};

  for (const item of list || []) {
    const raw = readQuestionCategoryFromItem(item);
    if (!raw) continue;

    const enriched = {
      ...raw,
      categoryName:
        raw.categoryName ||
        item.categoryName ||
        CATEGORY_NAMES_BY_ID[raw.id],
    };

    const keys = new Set();
    if (enriched.uuid != null) keys.add(String(enriched.uuid));
    if (enriched.id != null) keys.add(String(enriched.id));

    for (const key of keys) {
      byKey[key] = mergeCategoryInfo(byKey[key], enriched);
    }
  }

  return byKey;
}

export function getQuestionCategory(item, registry = null) {
  const raw = readQuestionCategoryFromItem(item);
  if (!raw) return null;

  const key = String(raw.uuid ?? raw.id ?? "");
  const fromRegistry = key && registry ? registry[key] : null;

  return {
    ...raw,
    ...fromRegistry,
    id: raw.id ?? fromRegistry?.id,
    uuid: raw.uuid ?? fromRegistry?.uuid,
    categoryName:
      raw.categoryName ||
      fromRegistry?.categoryName ||
      item.categoryName ||
      CATEGORY_NAMES_BY_ID[raw.id ?? fromRegistry?.id],
  };
}

export function getCategoryKey(item) {
  const cat = getQuestionCategory(item);
  if (!cat) return null;
  return String(cat.uuid ?? cat.id);
}

export function getCategoryGateQuestion(questionCategory, categoryName) {
  const name =
    questionCategory?.categoryName ||
    categoryName ||
    CATEGORY_NAMES_BY_ID[questionCategory?.id];
  const apiQuestion = questionCategory?.question?.trim?.() || "";

  return (
    apiQuestion ||
    CATEGORY_GATE_QUESTIONS[name] ||
    (name ? `Have you done ${name}?` : "Do you want to continue with this section?")
  );
}

function createGateItem(categoryKey, questionCategory, categoryName) {
  return {
    type: CATEGORY_GATE,
    uuid: `gate-${categoryKey}`,
    categoryKey,
    questionCategory,
    question: getCategoryGateQuestion(questionCategory, categoryName),
    questionOptions: [
      { uuid: `gate-${categoryKey}-yes`, label: "Yes", value: "1" },
      { uuid: `gate-${categoryKey}-no`, label: "No", value: "0" },
    ],
  };
}

function isTableCategory(item) {
  return !item.type && item.categoryName && Array.isArray(item.questions);
}

export function isTableQuestion(item) {
  if (!item) return false;
  if (item.type === TABLE) return true;
  return isTableCategory(item);
}

export function normalizeQuestionList(list) {
  if (!Array.isArray(list)) return [];
  if (list.length === 0) return [];
  if (list.some(isCategoryGate)) return list;

  const sourceList = list.map((rawItem) =>
    isTableCategory(rawItem) ? { ...rawItem, type: TABLE } : rawItem
  );
  const categoryRegistry = buildCategoryRegistry(sourceList);
  const normalized = [];
  const seenCategoryKeys = new Set();

  for (const item of sourceList) {
    const questionCategory = getQuestionCategory(item, categoryRegistry);
    const categoryKey = questionCategory
      ? String(questionCategory.uuid ?? questionCategory.id)
      : null;

    if (
      categoryKey &&
      isTableQuestion(item) &&
      !seenCategoryKeys.has(categoryKey)
    ) {
      seenCategoryKeys.add(categoryKey);
      normalized.push(
        createGateItem(
          categoryKey,
          questionCategory,
          item.categoryName || questionCategory?.categoryName
        )
      );
    }

    normalized.push(item);
  }

  return normalized;
}

export function isCategoryGate(item) {
  return item?.type === CATEGORY_GATE;
}

export function isCategorySkipped(categoryKey, categoryGates = {}) {
  return categoryGates[categoryKey] === false;
}

export function isItemSkipped(item, categoryGates = {}) {
  if (isCategoryGate(item)) return false;
  if (!isTableQuestion(item)) return false;
  const key = getCategoryKey(item);
  if (!key) return false;
  return isCategorySkipped(key, categoryGates);
}

export function findNextVisibleIndex(list, fromIndex, categoryGates, direction = 1) {
  let i = fromIndex;

  while (i >= 0 && i < list.length) {
    const item = list[i];
    if (isCategoryGate(item)) return i;
    if (!isItemSkipped(item, categoryGates)) return i;
    i += direction;
  }

  return direction === 1 ? list.length : -1;
}

export function resolveProgressToVisibleId(list, progressId, categoryGates = {}) {
  if (!list?.length) return progressId;

  const idx = list.findIndex((q) => q.uuid === progressId);
  if (idx === -1) return list[0]?.uuid ?? progressId;

  const item = list[idx];

  if (isItemSkipped(item, categoryGates)) {
    const next = findNextVisibleIndex(list, idx + 1, categoryGates, 1);
    if (next >= list.length) return list[list.length - 1]?.uuid;
    return list[next]?.uuid ?? progressId;
  }

  if (!isCategoryGate(item) && isTableQuestion(item)) {
    const key = getCategoryKey(item);
    if (key && categoryGates[key] === undefined) {
      const gateUuid = `gate-${key}`;
      if (list.some((q) => q.uuid === gateUuid)) return gateUuid;
    }
  }

  return progressId;
}

export function isGateYesOption(gateItem, optionUuid) {
  return gateItem?.questionOptions?.[0]?.uuid === optionUuid;
}

export function isCountableQuestion(item, categoryGates = {}) {
  if (isCategoryGate(item)) return false;
  if (!isTableQuestion(item)) return true;
  const key = getCategoryKey(item);
  if (!key) return true;
  return categoryGates[key] !== false;
}

export function getCountableQuestions(list, categoryGates = {}) {
  return list.filter((item) => isCountableQuestion(item, categoryGates));
}

export function getQuestionDisplayIndex(list, currentId, categoryGates = {}) {
  const countable = getCountableQuestions(list, categoryGates);
  const idx = countable.findIndex((q) => q.uuid === currentId);
  return idx >= 0 ? idx + 1 : 0;
}

export function getProgressPercent(list, currentId, categoryGates = {}) {
  const countable = getCountableQuestions(list, categoryGates);
  if (countable.length === 0) return 0;

  const currentItem = list.find((q) => q.uuid === currentId);
  if (currentItem && isCategoryGate(currentItem)) {
    const fullIdx = list.findIndex((q) => q.uuid === currentId);
    for (let i = fullIdx - 1; i >= 0; i--) {
      if (isCountableQuestion(list[i], categoryGates)) {
        const progressIdx = countable.findIndex((q) => q.uuid === list[i].uuid) + 1;
        return (progressIdx / countable.length) * 100;
      }
    }
    return 0;
  }

  const displayIndex = getQuestionDisplayIndex(list, currentId, categoryGates);
  if (displayIndex === 0) return 0;
  return (displayIndex / countable.length) * 100;
}

export function getLastCountableIndex(list, categoryGates = {}) {
  for (let i = list.length - 1; i >= 0; i--) {
    if (isCountableQuestion(list[i], categoryGates)) return i;
  }
  return -1;
}
