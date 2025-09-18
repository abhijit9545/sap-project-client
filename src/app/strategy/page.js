import React from 'react'
import FoundationSection from './Foundation'
import PrecisionSection from './Features'
import IndustrialMachineryImage from './Image'
import InnovationSection from './InnovationEngineer'
import Commitment from './Commitment'

export default function page() {
  return (
    <div>
        <FoundationSection/>
        <PrecisionSection/>
        <IndustrialMachineryImage/>
        <InnovationSection/>
        <Commitment/>
    </div>
  )
}
