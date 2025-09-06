'use client'
import { log } from "console"
import { Upload} from "lucide-react"
import * as React from "react"
const FileUpload: React.FC = () =>{

    const handleFileUploadButton  = () =>{
        const el = document.createElement("input");
        el.setAttribute("type", "file")
        el.setAttribute("accept", "application/pdf")
        el.addEventListener("change", (ev) =>{
            if (el.files && el .files.length > 0) {
                const file = el.files.item(0)
                
            }
        })
        el.click();

    }

    return (
        <div className=" bg-slate-900 text-white shadow-2xl flex justify-center items-vcenter p-4 rounded-lg border-white">
           <div onClick={handleFileUploadButton} className="flex justify-center items-center flex-col">
            <h3>Upload a pdf file</h3>
        <Upload />
        </div>
        </div>
    )

}
export default FileUpload;