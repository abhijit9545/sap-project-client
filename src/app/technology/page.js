import CentrifugalCastingSection from "./heat";
import ElastomerMoldingSection from "./lapping";
import MachiningGrindingSection from "./precisionmachining";
import ManufacturingProcesses from "./ckerka";
import RoboticCasting from "./surface";
import SinteringFacilitiesSection from "./grinding";
import SurfaceTreatment from "./elastomerproduct";
import LappingSuperfinishing from "./lapping";
import QuotingValidation from "./quoting";
import PowderMetallurgy from "./powdermetal";


export default function TechnologyPage() {
  return (
    <div>
      
      <ManufacturingProcesses/>
      <CentrifugalCastingSection/>
      <MachiningGrindingSection/>
      <SinteringFacilitiesSection/>
      <ElastomerMoldingSection/>
      <SurfaceTreatment/>
      <RoboticCasting/>
      <QuotingValidation/>
      <PowderMetallurgy/>
    </div>
  );
}
