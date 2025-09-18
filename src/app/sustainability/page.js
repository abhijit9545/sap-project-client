import React from 'react'
import CSRCommitment from './Commit'
import EducationCSR from './Education'
import EnvironmentCSR from './Environment'
import OurPromise from './OurPromise'
import Healthcare from './Healthcare'
import Community from './Community'



export default function page() {
  return (
    <div>
        <CSRCommitment/>
        <EducationCSR/>
        <EnvironmentCSR/>
        <OurPromise/>
        <Healthcare/>
        <Community/>
    </div>
  )
}
