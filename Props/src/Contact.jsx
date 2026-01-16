import "./Contact.css"

const Contact = (Props) => {
    return (

        <div className="Hello"> 
            <img src={Props.imgsrc} alt="img" className="Image" />
                <h4>{Props.name}</h4>
                <p>{Props.email}</p>
                <p>{Props.phone}</p>
         </div>
    )

}
export default Contact;