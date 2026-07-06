import React, { useState } from "react";
import { Pencil, X } from "lucide-react";

const App = () => {
  const notes = JSON.parse(localStorage.getItem("notes")) || [];

  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState(notes);

  function submitHandler(e) {
    e.preventDefault();
    if (title === "" || details === "") {
      return;
    }

    const copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);

    localStorage.setItem("notes", JSON.stringify(copyTask));

    setTitle("");
    setDetails("");
  }

  const deleteNote = function (idx) {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
    localStorage.setItem("notes", JSON.stringify(copyTask));
  };

  const editNote = function (idx) {
    setTitle(task[idx].title);
    setDetails(task[idx].details);
    deleteNote(idx);
  };

  return (
    <div className="min-h-screen lg:h-screen w-full bg-black text-white lg:flex p-5 lg:gap-5 bg-[url('https://images.unsplash.com/photo-1651021680055-061c55014aef?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center bg-no-repeat">
      <div className="lg:w-1/2 w-full flex flex-col gap-10">
        <div className="flex gap-5">
          <h1 className="font-bold text-3xl">My Notes</h1>
          <img
            className="w-10"
            src="https://cdn-icons-png.flaticon.com/512/5956/5956876.png"
            alt=""
          />
        </div>
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col gap-5"
        >
          <input
            className="border-none bg-black/30  p-3 rounded-2xl outline-none"
            type="text"
            placeholder="Enter notes title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          />
          <textarea
            className="border-none bg-black/30  p-3 rounded-2xl h-30 outline-none resize-none"
            name=""
            id=""
            placeholder="Enter details"
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
            }}
          ></textarea>
          <button className="border-none active:bg-white/80 active:scale-99 py-3 rounded-2xl bg-white/60 text-black font-bold outline-none">
            Add Note
          </button>
        </form>
      </div>
      <div className="flex flex-col lg:w-1/2 mt-5 lg:mt-0 w-full h-full">
        <h2 className="mb-5 text-center">Double click to edit note</h2>
        <div className="flex-1 flex items-start justify-center  flex-wrap gap-3 lg:gap-5 h-full overflow-y-auto p-3 lg:p-2 scrollbar-none">
          {task.map(function (element, idx) {
            return (
              <div
                key={idx}
                className="cursor-pointer select-none group relative  bg-blue-300/40 text-gray-200 px-3 pt-7 pb-4 w-42 h-50 rounded-2xl  flex flex-col justify-start"
                onDoubleClick={() => {
                  editNote(idx);
                }}
              >
                <h2
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="hidden group-hover:block cursor-pointer  active:scale-75 absolute top-1.5 right-1.5 rounded-4xl text-white bg-red-500 p-1"
                >
                  <X size={12} strokeWidth={2.95} />
                </h2>
                <div className="overflow-auto scrollbar-none mr-2">
                  <h3 className="leading-tight font-bold border-b-2 pb-3 mb-2 text-2sm text-center text-white">
                    {element.title}
                  </h3>
                  <p className="leading-tight font-medium text-sm text-white text-center">
                    {element.details}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
