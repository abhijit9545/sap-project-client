import FAQSection from "./FAQ";
import FarmingSupportSection from "./FarmingSupport";
import KeyBenefits from "./KeyBenifits";
import ProductsUsed from "./ProductsUsed";

export default function construction(){
    return(

        <div>
            <FarmingSupportSection/>
            <ProductsUsed/>
            <KeyBenefits/>
            <FAQSection/>
        </div>

    )
}