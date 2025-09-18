import FAQSection from "./FAQ";
import FarmingSupportSection from "./FarmingSupport";
import KeyBenefits from "./KeyBenifits";
import ProductsUsed from "./ProductsUsed";

export default function defence(){
    return(

        <div>
            <FarmingSupportSection/>
            <ProductsUsed/>
            <KeyBenefits/>
            <FAQSection/>
        </div>

    )
}