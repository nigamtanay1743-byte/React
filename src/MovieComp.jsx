import "./MovieComp.css"
const MovieComp = (props) => {
    return(
        <div id="movie-comp">
        <img src={props.poster} alt={props.title}  id="Poster"/>
        <h1>{props.title}</h1>
        <p>{props.year}</p>
        <p>{props.genre}</p>
        <p>{props.description}</p>
        <p>Rating :{props.rating}</p>

        </div>
    )
}   
export default MovieComp;