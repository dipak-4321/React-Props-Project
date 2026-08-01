import {Bookmark} from 'lucide-react';
import { BookmarkCheck } from 'lucide-react';
const Layouts = (props) => {
  console.log(props);
  return (
        <>

      <div className="container">

      <div className="header">
        <img src={props.img} />
        <button>Save <Bookmark /></button>
      </div>
      <div className="halfs">

      <div className="center">
        <h3>{props.user}<span > 5 days ago</span></h3>
      <h2>{props.job}</h2>
        <div >
          <h5 className='workdetails'>{props.work1}</h5>
          <h5 className='workdetails'>{props.work2}</h5>
        </div>
      </div>

      <div className="footer">
        <div className="forfooter">
        <div >
          <h3>${props.sal}</h3>
          <p>{props.address}</p>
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