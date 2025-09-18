import ApplicationsSection from "./Application"
import IndustrialMachineryImage from "./IndustrialMachine"
import ManufacturingCapabilities from "./ManufacturingCapabilities"
import MaterialsAndTolerances from "./MaterialsandTolerance"
import ProductOverview from "./ProductOverview"
import QuoteSection from "./QuoteSection"
import TechnicalSpecificationsTable from "./TechnicalSpecification"


export default function PrecisionComponentsPage(){
    return(
        <div>
            
             <ProductOverview/>
             <ApplicationsSection/>
             <TechnicalSpecificationsTable/>
             <MaterialsAndTolerances/>
             <IndustrialMachineryImage/>
             <ManufacturingCapabilities/>
             <QuoteSection/>

        </div>
    )
}
