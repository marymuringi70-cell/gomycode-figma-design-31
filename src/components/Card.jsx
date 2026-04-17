
export function Card(props) {
  return (
    <div className="bg-white rounded-xl p-6 ">
      <img src={props.imgUrl} 
            alt={props.alt} />
      <p className="text-black">{props.description}</p>
    </div>
  );
}
