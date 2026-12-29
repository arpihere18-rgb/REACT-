
import { useState } from 'react'

import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import StudentCard from './components/StudentCard'
import StringProps from './components/StringProps'
import NumberProps from './components/NumberProps'
import BooleanProps from './components/BooleanProps'
import ArrayProps from './components/ArrayProps'
import ObjectProps from './components/ObjectProps'
import FunctionProps from './components/FunctionProps'
import ChildrenProps from './components/ChildrenProps'
import Counter from './components/Counter'
import HomeworkProps from './components/HomeworkProps'
import Password from './components/Password'
import PasswordUseState from './components/PasswordUseState'
import SubmitForm from './components/SubmitForm'
import LoginStatus from './components/LoginStatus'
import Notification from './components/Notification'
import ShareNameInput from './components/ShareNameInput'
import DisplayShare from './components/DisplayShare'
import DisplayCounter from './components/DisplayCounter'
import ShareCounter from './components/ShareCounter'
import Registration from './components/Registration'
import FruitArray from './components/FruitArray'
import AddFruitArray from './components/AddFruitArray'
import DeleteArray from './components/DeleteArray'
import ObjectState from './components/ObjectState'
import RegistrationObject from './components/RegistrationObject'
import WithOutDependency from './components/WithOutDependency'
import EmptyDependency from './components/EmptyDependency'
import WithDependency from './components/WithDependency'
import Displaynameinconsole from './components/Displaynameinconsole'

function App() {


  // const [name, setName] = useState("")
  // const [age, setAge] = useState("")

  // function handleClick() {
  //   alert("Button is Clicked!")
  // }

  // function newClick() {
  //   alert("Message appeared")
  // }

  // const name = "Arpi"
  // const age = 21
  // const num1 = 20
  // const num2 = 10

  return (
    <>
      {/* 
      <Navbar />

      <h1>I am {name}</h1>
      <p>My first react project is here! at the age of {age}</p>
      <p>Total sum is {num1 + num2}</p>
      <p>Product is {num1 * num2}</p>

      <StudentCard name="Arpita" age={21} course="BSC CSIT" />

      <StudentCard name="Huri" age={22} course="IDK" />

      <StringProps name="HAWA" />

      <NumberProps age={22} marks={99} roll={4} />

      <BooleanProps
        isActive={true}
        isAvailable={false}
        isPass={true}
      />

      <ArrayProps
        skills={["Hawa", "Huri", "Pani", "Puri"]}
        subjects={["Numerical methods", "DBMS", "Stats", "COA"]}
        marks={[10, 10, 20, 40, 50]}
      />

      <ObjectProps
        student={{ name: "Arpita Sharma", age: 22 }}
        employee={{
          Name: "Hawa",
          ID: "0721",
          salary: "100k"
        }}
      />

      <FunctionProps
        handleClick={handleClick}
        newClick={newClick}
      />

      <ChildrenProps>
        <h3>Arpita Sharma</h3>
        <p>Learning React</p>
        <button>Read more</button>
      </ChildrenProps>

      <Footer />

     
      

      {/* <HomeworkProps
        Age={[19, 21, 22]}
        ison={true}
        isok={true}
        ispass={false}
        teacher={{
          faculty: "CSIT",
          Id: 101
        }}
      />
<Counter />
      <Password />
      */}

      {/* <SubmitForm /> */}
      {/* <LoginStatus />
      <Notification /> */}

      {/* 
      <ShareNameInput
        name={name}
        setName={setName}
        age={age}
        setAge={setAge}
      />

      <DisplayShare
        name={name}
        age={age} /> */}



      {/* <ShareCounter />

      <Registration />
{/* <FruitArray /> */}

      {/* <AddFruitArray /> */}

      {/* <DeleteArray /> */}

      {/* <ObjectState /> */}

      {/* <RegistrationObject /> */}

      {/* <WithOutDependency />

      <EmptyDependency /> */}

      {/* <WithDependency /> */}
      <Displaynameinconsole />
    </>
  )
}

export default App
