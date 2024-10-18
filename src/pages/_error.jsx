import { useRouter } from "next/router";
import React, { useEffect } from "react";

const Index = () => {
  const router = useRouter();
  useEffect(() => {
    router.push(router.asPath);
  }, []);
  return <div></div>;
};

export default Index;
