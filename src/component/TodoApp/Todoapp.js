import React, { Component } from 'react'
import "./TodoApp.css"

export default class Todoapp extends Component 
{
  handleChange=(event)=>  {
    this.setState({[event.target.name]:event.target.value})//for single input boxes
   // this.setState({[event.target.name]:event.target.value})//for multiple input boxes  
    
  }
  state=
  {
    input:"",
    items :[],
    showDiv:false,
    editedIndex:"" ,
    update:""
  
  }
  storeItems=(event)=>
  {
    event.preventDefault();
    const {input} = this.state;
   //Normal method to save enrtred value to the array
    //const allItems =this.state.items;
    //allItems.push(input);
    //this.setState({items:allItems});

    //Spread operator concept (...)to save value to the array

    this.setState({items:[...this.state.items,input],input:"",update:""}   
    )   
  }

  deleteItem =(index)=>
  {
    //Basic method for deletion
   //const allItems=this.state.items;
   //allItems.splice(index,1);//to delete splice is used
   //this.setState({items:allItems})

   //Advanced method for deletion
   this.setState({items:this.state.items.filter((value,index1)=>index1!==index)})
  }
  editItem=(index)=>
  {
    console.log("edit")
    this.setState({showDiv:true,editedIndex:index})
  
  }
  updateItem=(index)=>
  {
    console.log("update success")
    this.setState({showDiv:false})
    const allItems=this.state.items;
    
    allItems[index]=this.state.update
   
    this.setState({items:allItems,update:""})
   // editedValue
  }

  render() {
   // const { input,email,pass,age addr}= this.state
   const {input,items,showDiv,update,editedIndex}=this.state
   console.log(items)
    return (
      <div className='todo-container'>
       
        <form className='input-section' onSubmit={this.storeItems}>
           <h1>To do App</h1>
          <input type='Text' placeholder='Enter items...' onChange={this.handleChange} value={input} name='input'></input>
                 
        </form>
        <ul>
           {items.map((value,index)=>
           (
            
            <li key={index}>{value}

            {showDiv && editedIndex === index &&
            (
            <div className='update-item' >
            <input type='Text' name='update' value={update} onChange={this.handleChange}></input>
            <i class="fa-solid fa-arrow-rotate-right" onClick={()=>this.updateItem(index)}>

            </i>
            </div>
              
            )}           
            
            
            <i  className="fa-solid fa-pen-to-square"  
             onClick={()=>this.editItem(index)}></i>
            <i className="fa-solid fa-trash-can" onClick={()=>this.deleteItem(index)}></i>
            
            </li>
            
            //using call back dunction ()=> before deleteItem(index) to avoild the function call infinite
           )

           )}

          </ul>
          
          
      </div>
    )
  }
}
