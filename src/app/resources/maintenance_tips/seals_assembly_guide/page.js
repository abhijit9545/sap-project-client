import React from 'react'
import SealsAssemblyGuide from './seals'
import HousingPreparation from './HousePreparation'
import AssemblyLubricants from './AssemblyLubricant'
import SealInstallation from './SealInstallation'
import StepByStepSealInstallation from './DueCone'
import SealInstallationInsideHousing from './InstallationSealInside'
import SealDoAndDonts from './DoAndDonts'

export default function page() {
  return (
    <div>
        <SealsAssemblyGuide/>
        <HousingPreparation/>
        <AssemblyLubricants/>
        <SealInstallation/>
        <StepByStepSealInstallation/>
        <SealInstallationInsideHousing/>
        <SealDoAndDonts/>
    </div>
  )
}
