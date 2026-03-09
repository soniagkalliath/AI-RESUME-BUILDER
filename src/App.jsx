import React, { useState } from "react";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";

function App() {

const [resumeData,setResumeData] = useState({
name:"",
education:"",
experience:"",
jobRole:"",
skills:"",
summary:""
})

return (

<div style={{display:"flex",gap:"40px",padding:"40px"}}>

<ResumeForm
resumeData={resumeData}
setResumeData={setResumeData}
/>

<ResumePreview
resumeData={resumeData}
/>

</div>

)

}

export default App;