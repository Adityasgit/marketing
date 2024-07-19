import { useRouter } from "next/router";
import React, { useEffect } from "react";

const Index = () => {
  const router = useRouter();
  useEffect(() => {
    console.log(router.query.id);
  });
  return <div>{router?.query?.id}</div>;
};

export default Index;
