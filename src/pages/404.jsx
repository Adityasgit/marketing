import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { isDynamicRoute } from "next/dist/shared/lib/router/utils";
import { getRouteRegex } from "next/dist/shared/lib/router/utils/route-regex";
import { getClientBuildManifest } from "next/dist/client/route-loader";

async function pageExists(location) {
  const { sortedPages } = await getClientBuildManifest();
  console.log(sortedPages);
  const pathname = location === "/" ? location : location.replace(/\/$/, "");
  console.log(pathname);
  console.log(sortedPages.includes(pathname));
  console.log(
    sortedPages.some((page) => {
      return isDynamicRoute(page) && getRouteRegex(page).re.test(pathname);
    })
  );
  return (
    sortedPages.includes(pathname) ||
    sortedPages.some((page) => {
      return isDynamicRoute(page) && getRouteRegex(page).re.test(pathname);
    })
  );
}

const Index = () => {
  const router = useRouter();

  const [isNotFound, setIsNotFound] = useState(false);

  useEffect(() => {
    if (router.isReady) {
      pageExists(router.asPath).then((exists) => {
        if (!exists) {
          setIsNotFound(true);
          console.log("notFound");
          // router.push("/");
        } else router.replace(router.asPath);
      });
    }
  }, [router.isReady, router.asPath, router]);

  if (!isNotFound) {
    return <div>loading...</div>;
  }

  return (
    <>
      {" "}
      <div>404 NOT FOUND </div>
      <div>go to /</div>
    </>
  );
};

export default Index;
