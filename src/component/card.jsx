import {Bookmark} from 'lucide-react'

export const Card = (props) => {
  return (
    <div className="card">
        <div className="top">
          <img src={props.logo} alt="" />
          <button>Save <Bookmark color='#dadada'/> </button>
        </div>
        <div className="center">
          <div><h2>{props.company}<span>{props.date}</span></h2></div>
          <div><h1>{props.post}</h1></div>
          <div className="level">
          <div className="level1">{props.tag1}</div>
          <div className="level1">{props.tag2}</div>
        </div>
        </div>
        <div className="bottom">
          <div className="price">
          <h3>{props.pay}</h3>
          <p>{props.loc}</p>
         </div>
        <span><button className='btn'>Apply now</button></span>
      </div>
      </div>
  )
}

export default Card