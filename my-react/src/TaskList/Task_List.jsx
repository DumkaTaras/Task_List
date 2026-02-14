import React, { Component } from "react";
import "./task.css";
class TaskList extends Component {
  state = {
    exercises: [],
    exercise_name: "",
  };

  getExercise = (event) => {
    this.setState({ exercise_name: event.target.value });
  };
  addExercise = () => {
    if(this.state.exercise_name == ''){
        return 0;
    }
    this.setState({
      exercise: (this.state.exercises = [
        ...this.state.exercises,
        this.state.exercise_name,
      ]),
    });
    this.state.exercise_name = "";
  };

  deleteExercise = (key) =>{
    console.log(key)
    let deleted = (this.state.exercises);

        deleted = [...deleted.slice(0,key),...deleted.slice(key+1,this.state.exercises.length)];
    
    console.log(deleted);
    this.setState({exercise: this.state.exercises = deleted})
  }

  render() {
    let counterExercises = 1; 
//     let array_exercises = this.state.exercises;
//     let deleteExercise = (key) =>{
//         console.log(key)
//     array_exercises.pop(key)
//   }
    return (
      <div className="container">
        <h2>Список завдань</h2>
        <div className="form">
        <input
          type="text"
          placeholder="Додати завдання..."
          onChange={this.getExercise}
          value={this.state.exercise_name}
        />
        <button className="add" onClick={this.addExercise}>
          Додати
        </button>

        <ul className="list">
          {this.state.exercises.map((el,index) => (
            <li key={index}>
            <span><span>{counterExercises++}.</span>"{el}"</span>
            <button className="delete" onClick={()=>{this.deleteExercise(index)}}>Видалити завдання</button>
            </li>
          ))}
        </ul>
        </div>
      </div>
    );
  }
}

export default TaskList;
