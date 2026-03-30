import React, { Component } from 'react'
import "./UpdateItem"

export default class UpdateItem extends Component {

    
  render() {
    return (
      
       
    
       <div className="overlay">
          <div className="popup">
             <input type='Text'></input>
            <i class="fa-solid fa-arrow-rotate-right"></i>
            <button className="close-button" >
              X
            </button>
            
          </div>
        </div>
    )
  }
}
