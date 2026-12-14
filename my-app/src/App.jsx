import Login from "./Login"
import Home from "./components/home"
import Signin from "./components/sign in"
import Content from "./components/content"
import Menu from "./components/menu"
import Profile from "./components/profile"


function App() {
  return (
    <div>
      <Home />
      <h1>Hello</h1>
      <Signin />
      <Login />
      <Content />
      <p>Mastering paragraph writing is a key skill for effective English communication. Paragraph Writing helps students convey ideas clearly, whether answering exam questions, writing essays, or storytelling. On this page, you’ll explore paragraph writing topics, practical formats, examples, and tips suitable for all levels—from kids to advanced learners. Equip yourself with techniques to excel in English paragraph writing confidently.</p>
      <Menu />
      <Profile />
    </div>
  )
}
export default App