import Image from "next/image";

import Strategy from "./home/Strategy";
import Product from "./home/Product";
import Industries from "./home/Industries";
import Whychooseus from "./home/Whychooseus";
import Innovation from "./home/Innovation";
import GlobalReach from "./home/GlobalReach";
import RecentBlog from "./home/RecentBlog";
import WeCare from "./home/WeCare";
import AllTheFacts from "./home/AllTheFacts";


export default function Home() {
  return (
    <div>
      
      <Strategy/>
      <Product/>
      <Industries/>
      <Whychooseus/>
      <Innovation/>
      <GlobalReach/>
      <RecentBlog/>
      <WeCare/>
      <AllTheFacts/>
      

    </div>
  );
}
