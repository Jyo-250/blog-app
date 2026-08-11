import Header from './Header';
import Nav from './Nav';
import Footer from './Footer';
import Home from './Home';
import NewPost from './NewPost';
import PostPage from './PostPage';
import About from './About';
import Missing from './Missing';
import { Route, Routes, useNavigate} from 'react-router-dom';
import { useEffect, useState } from 'react';
import {format} from 'date-fns';

function App() {
  const [posts,setPosts] = useState([
    {
      "id": 1,
      "title": "Getting Started with React",
      "datetime": "August 10, 2026",
      "body": "React is a JavaScript library for building user interfaces. It allows us to create reusable components and manage application state efficiently."
    },
    {
      "id": 2,
      "title": "Understanding React State",
      "datetime": "August 9, 2026",
      "body": "State allows React components to store and manage data that can change over time. The useState hook makes it easy to work with state in functional components."
    },
    {
      "id": 3,
      "title": "Why Learn JavaScript?",
      "datetime": "August 8, 2026",
      "body": "JavaScript is one of the most important technologies for web development. A strong understanding of JavaScript makes learning frameworks like React much easier."
    },
    {
      "id": 4,
      "title": "My Web Development Journey",
      "datetime": "August 7, 2026",
      "body": "Learning web development takes consistency and practice. Building small projects is a great way to turn theoretical knowledge into practical skills."
    },
    {
      "id": 5,
      "title": "Understanding REST APIs",
      "datetime": "August 6, 2026",
      "body": "REST APIs allow applications to communicate using HTTP requests. Common operations include creating, reading, updating, and deleting resources."
    }
  ])
  const [search,setSearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [postTitle,setPostTitle] = useState('');
  const [postBody,setPostBody] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const filteredResults = posts.filter(post =>
    ((post.body).toLowerCase()).includes(search.toLowerCase())
    || ((post.title).toLowerCase()).includes(search.toLowerCase()));
    setSearchResults(filteredResults.reverse());
  },[posts,search])

  const handleDelete = (id) =>{
    const postList = posts.filter(post => post.id != id);
    setPosts(postList);
    navigate('/');
  }

  const handleSubmit = (e) =>{
    e.preventDefault();
    const id = posts.length ? posts[posts.length - 1].id + 1 : 1;
    const datetime = format(new Date(), 'MMMM dd, yyyy pp');
    const newPost = {id, title: postTitle, datetime, body: postBody};
    const allPosts = [...posts, newPost];
    setPosts(allPosts);
    setPostTitle('');
    setPostBody('');
    navigate('/');
  }

  return (
    <div className='App'>
      <Header title = "React JS Blog"/>
      <Nav search={search} setSearch={setSearch}/>
      <Routes>
        <Route path="/" element={<Home posts={searchResults}/>} />
        <Route path="/post" element={<NewPost handleSubmit={handleSubmit} postTitle={postTitle} postBody={postBody} setPostTitle={setPostTitle} setPostBody={setPostBody}/>} />
        <Route path="/post/:id" element={<PostPage posts={posts} handleDelete = {handleDelete}/>} />
        <Route path="/about" element={<About />} />
        <Route path="/missing" element={<Missing />} />
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;
