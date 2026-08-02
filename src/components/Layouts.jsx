import {Bookmark} from 'lucide-react';
import { BookmarkCheck } from 'lucide-react';
const Layouts = (props) => {
  console.log(props);
  return (
        <>

      <div className="container">

      <div className="header">
        <img src={props.brandLogo} />
        <button>Save <Bookmark /></button>
      </div>
      <div className="halfs">

      <div className="center">
        <h3>{props.companyName}<span > {props.datePosted}</span></h3>
      <h2>{props.post}</h2>
        <div >
          <h5 className='workdetails'>{props.tag1}</h5>
          <h5 className='workdetails'>{props.tag2}</h5>
        </div>
      </div>

      <div className="footer">
        <div className="forfooter">
        <div >
          <h3>{props.pay}</h3>
          <p>{props.location}</p>
        </div>
        <button style={{
          height : 38,
          width : 93,
          borderRadius : 10,
          color : 'white',
          backgroundColor : 'black',
          border : 'none'
        }}>Apply Now</button>
        </div>
      </div>

      </div>
      
      </div>

  
    </>
  )
}
export default Layouts