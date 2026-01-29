import "./Navigation.css"
function Navigation() {
  return (
    
      <ul className="Navigation">
        <div>
            
            <li>   <span
        style={{
          margin: "8px",
          display: "inline-block",
          fontSize: "20px",
          color: "#080806",
          backgroundColor: " yellow",
          borderRadius: "6px",
          padding: "5px 5px",
        }}
      >
        ✪
      </span>
                <a href="">Pop Critic</a></li>
            </div>
            <div className="RightNav">
            <li><input type="text" placeholder="Search The Movies"/></li>
            <li ><a href="">Login</a></li> </div>
      </ul>
    )
}
export default Navigation