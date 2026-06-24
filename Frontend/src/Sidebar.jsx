import "./Sidebar.css";
import { useContext, useEffect } from "react";
import { MyContext } from "./MyContext.jsx";
import { v1 as uuidv1 } from "uuid";

function Sidebar() {
  const {
    allthreads,
    setAllThreads,
    currThreadId,
    setNewChat,
    setPrompt,
    setReply,
    setCurrThreadId,
    setPrevChats,
  } = useContext(MyContext);

  const getAllThreads = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/thread");
      const res = await response.json();
      const filteredData = res.map((thread) => ({
        threadId: thread.threadId,
        title: thread.title,
      }));
      // console.log(filteredData);
      setAllThreads(filteredData);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getAllThreads();
  }, [currThreadId]);

  const createNewChat = () => {
    setNewChat(true);
    setPrompt("");
    setReply(null);
    setCurrThreadId(uuidv1());
    setPrevChats([]);
  };

  const changeThread = async (newThreadId) => {
    setCurrThreadId(newThreadId);

    try {
      const response = await fetch(
        `http://localhost:8080/api/thread/${threadId}`,
      );
      const res = await response.json();
      console.log(res);
      setPrevChats(res);
      setNewChat(false);
      setReply(null);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteThread = async (threadId) => {
    try{
        const response = await fetch(`http://localhost:8080/api/thread/${threadId}`, {method: "DELETE"});
        const res = await response.json();
        console.log(res);

        // updated thread re-render
        setAllThreads(prev = prev.filter(thread.threadId !== threadId));

        if(threadId === currThreadId){
            createNewChat();
        }
    }catch(err){
        console.log(err);
    }
  }

  return (
    <section className="sidebar">
      {/* new chat button */}
      <button onClick={createNewChat}>
        <img
          src="src/assets/blacklogo.png"
          alt="gbt logo"
          className="logo"
        ></img>
        <i className="fa-regular fa-pen-to-square"></i>
      </button>

      {/* history */}
      <ul className="history  ">
        {allthreads?.map((thread, idx) => (
          <li key={idx} onClick={changeThread} className={thread.threadId === currThreadId ? "highlighted" : " "} >
            {thread.title}
            <i className="fa-solid fa-trash"
                onClick={(e) =>{
                    e.stopPropagation();
                    deleteThread(thread.threadId);
                }}
            ></i>{" "}
          </li>
        ))}
      </ul>

      {/* signin */}
      <div className="sign">
        <p>By Om Anerao &hearts;</p>
      </div>
    </section>
  );
}

export default Sidebar;
