import React, { useState } from "react";

const App = () => {

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [course, setCourse] = useState("");
const [gender, setGender] = useState("");
const [skill, setSkill] = useState("");
const [dob, setDob] = useState("");
const [image, setImage] = useState("");
// const [students, setStudents] = useState("")




const  handleSubmit =(e)=>{
e.preventDefault();
console.log("Form Submitted");

const student = {
  name,
  email,
  phone,
  course,
  gender,
  skill,
  dob,
  image,
};

console.log(student);
};








  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h3> 🎓 Student Registration </h3>
        <label> 👤 Full Name : </label>
        <br />
        <input type="text" placeholder="Enter Your Name " value={name} onChange={(e) => setName(e.target.value)} />
        <br />
        <br />
        <label> 📧 Email : </label>
        <br />
        <input type="email" placeholder=" Enter Your Email" value={email} onChange={(e) => setEmail(e.target.value)}/>

        <br />
        <br />
        <label> 📱 Phone : </label>
        <br />
        <input type="number" placeholder=" Enter Your no." value={phone} onChange={(e) => setPhone(e.target.value)}/>

        <br />
        <br />

        <label> 🎓 Course : </label>
        <br />
        <select value={course} onChange={(e) => setCourse(e.target.value)}>
          <option value="" >Select Course</option>
          <option value="BCA" >BCA</option>
          <option value="MCA" >MCA</option>
          <option value="B.Tech" >B.Tech</option>
          <option value="M.Tech" >M.Tech</option>
        </select>
        <br />
        <br />
        <label> ⚧ Gender : </label>
        <br />
        <input type="radio" name="gender" value="Male" checked={gender === "Male"} onChange={(e) => setGender(e.target.value)} />
        <label> Male</label>

        <input type="radio" name="gender" value="Female" checked={gender === "Female"} onChange={(e) => setGender(e.target.value)}/>
        <label> Female</label>

        <br />
        <br />
        <label> Skills :</label>
        <br />
        <input type="radio" name="skill" value="HTML" checked={skill === "HTML"} onChange={(e) => setSkill(e.target.value)} />
        <label> HTML</label>

        <input type="radio" name="skill" value="CSS"  checked={skill === "CSS"} onChange={(e) => setSkill(e.target.value)}/>
        <label> CSS</label>

        <input type="radio" name="skill" value="REACT" checked={skill === "REACT"} onChange={(e) => setSkill(e.target.value)}/>
        <label> REACT</label>

        <input type="radio" name="skill" value="JAVASCRIPT" checked={skill === "JAVASCRIPT"} onChange={(e) => setSkill(e.target.value)} />
        <label> JAVASCRIPT</label>
        <br />
        <br />
        <label> 📅 Date</label>
        <br />
        <input type="date" value={dob} onChange={(e) => setDob(e.target.value)}/>

        {/* <img src="./" alt="" /> */}

        <button type="submit">Submit</button>
        <br />
        <br />

      </form>
    </div>
  );

};

export default App;
