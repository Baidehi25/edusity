import React from 'react'
import './Contact.css'
import msg from '../../assets/msg-icon.png'
import mail from '../../assets/mail-icon.png'
import phone from '../../assets/phone-icon.png'
import location from '../../assets/location-icon.png'
import arrow from '../../assets/white-arrow.png'

const Contact = () => {

    const [result, setResult] = React.useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "89c153d6-63f1-40a1-be6d-e0aa157cd88e");

        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });

        const data = await response.json();

        if (data.success) {
          setResult("Form Submitted Successfully");
          setResult(data.message);
          event.target.reset();
        } else {
          console.log("Error", data);
          setResult(data.message);
        }
    };

  return (
    <div className='contact' id='Contact'>
      <div className="contactcol">
        <h3>Send us a message <img src={msg} alt="" /></h3>
        <p>Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>
        <ul>
            <li><img src={mail} alt="" />23052475@kiit.ac.in</li>
            <li><img src={phone} alt="" />+91 01234 56789</li>
            <li><img src={location} alt="" />Bhubaneswar, Odisha</li>
        </ul>
      </div>
      <div className="contactcol">
        <form onSubmit={onSubmit}>
            <label>Your Name</label>
            <input type="text" name='name' placeholder='Enter your Name' required/>
            <label>Email-ID</label>
            <input type="text" name='email' placeholder='Enter your Email-ID' required/>
            <label>Phone Number</label>
            <input type="tel" name='phone' placeholder='Enter your Phone Number' required/>
            <label>What's your message?</label>
            <textarea name="message" rows={6} placeholder='Enter your message' required></textarea>
            <button type='Submit' className='btn darkbtn'>Submit <img src={arrow} alt="" /></button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  )
}

export default Contact
