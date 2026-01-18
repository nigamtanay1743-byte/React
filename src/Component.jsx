import "./Component.css"
const Component = (props) => {
    return(
        <div className="Parent">
            <div className="Image">
                <img src={props.imgsrc} alt="img" className="Image"/>

            </div>
                <div id="Content">
                    <div>
                        <div id="city">{props.title}<a href="https://www.google.com/maps" id="link">View On google maps</a></div>
              
                        <br/>
                        <h2>&#128205;{props.description}</h2>

                    </div>
                    <div>
                        <div>{props.about}</div>

                    </div>
                </div>
        </div>
    )
};

export default Component;