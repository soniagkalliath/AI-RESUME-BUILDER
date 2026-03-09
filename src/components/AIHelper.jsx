import React from "react";
import * as use from "@tensorflow-models/universal-sentence-encoder";
import "@tensorflow/tfjs";
import jobskills from "../assets/jobSkills.json";
import summaries from "../assets/summaries.json";

function AIHelper({resumeData,setResumeData}){

async function generateAI(){

setResumeData({
...resumeData,
skills: jobskills[resumeData.jobRole].join(', '),
summary: summaries[resumeData.jobRole]
})

//make api call to save resume
}

return(

<div>

<button onClick={generateAI}>
Generate AI Skills & Summary
</button>

</div>

)

}

export default AIHelper 