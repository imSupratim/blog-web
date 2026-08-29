import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Navigate, useParams } from "react-router-dom";

const EditPost = () => {
  const [title, setTitle] = useState("");
  const {id} = useParams();
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [files, setFiles] = useState("");
  const [redirect, setRedirect] = useState(false);
  const [cover, setCover] = useState('');
  
  const modules = {
  toolbar: [
    [{ header: [1, 2, false] }],
    ["bold", "italic", "underline", "strike", "blockquote"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["link", "image"],
    ["clean"],
  ],
};

const formats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "blockquote",
  "list",
  "bullet",
  "code-block",
  "align",
  "color",
  "background",
  "link",
  "image",
  "video",
];

    useEffect(()=>{
        fetch('http://localhost:4000/post/'+id).then(response => {
            response.json().then(postInfo => {
                setTitle(postInfo.title);
                setSummary(postInfo.summary);
                setContent(postInfo.content);
            })
        })
    }, []);

   function updatePost(ev){
        ev.preventDefault();
        const data = new FormData();
        data.set("title", title);
        data.set("summary", summary);
        data.set("content", content);
        if(files?.[0]){
            data.set("photo", files?.[0]);
        }
        fetch('http://localhost:4000/post', {
            method: 'PUT',
            body: data,
        });
        setRedirect(true);
   }

  if(redirect){
      return <Navigate to={'/post/'+id} />
    }
  
    return (
      <form
        onSubmit={updatePost}
        action="/post"
        method="POST"
        enctype="multipart/form-data"
      >
        <input
          type="title"
          placeholder="Title"
          value={title}
          onChange={(ev) => setTitle(ev.target.value)}
        />
        <input
          type="summary"
          placeholder="Summary"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
        />
        <input
          type="file"
          name="photo"
          onChange={(e) => setFiles(e.target.files)}
        />
        <ReactQuill
          value={content}
          onChange={(newValue) => setContent(newValue)}
          modules={modules}
          formats={formats}
        />
        <button style={{ marginTop: "10px" }}>Update Post</button>
      </form>
    )
}

export default EditPost
