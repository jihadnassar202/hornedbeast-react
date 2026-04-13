function HornedBeast(props) {
  
    return (
    <div>
        <h2>{props.title}</h2>
        <img src={props.image_url} 
        alt={props.title}
        width="300"/>
        <p>{props.description}</p>
    </div>
    )
}

export default HornedBeast;
