import { useState } from 'react'

const Statistics = (props) => {
  const StatisticsLine = ({ text, value }) => {
    return (
      <tr>
        <td>{text}:</td>
        <td>{value}</td>
      </tr>
    );
  };
  if (props.good === 0 && props.neutral === 0 && props.bad === 0) {
    return (
      <div>
        <h1>statistics</h1>
        No feedback given
      </div>
    )
  }
  return (
    <div>
      <table>
        <h1>statistics</h1>
        <StatisticsLine
          text = "good"
          value = {props.good}
        />
        <StatisticsLine
          text = "neutral"
          value = {props.neutral}
        />
        <StatisticsLine
          text = "bad"
          value = {props.bad}
        />
        <StatisticsLine
          text = "all"
          value = {props.all}
        />
        <StatisticsLine
          text = "average"
          value = {props.average / props.all}
        />
        <StatisticsLine
          text = "positive"
          value = {(props.good/props.all)*100}
        />
      </table>
    </div>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const [average, setAverage] = useState(0)
  const [all, setAll] = useState(0)

  const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

  const goodFeedback = () => {
    const updatedGoodClick = good + 1;
    setAverage(average+1)
    setGood(good+1)
    setAll(updatedGoodClick + bad + neutral)
  }
  const neutralFeedback = () => {
    const updatedNeutralClick = neutral + 1;
    setNeutral(neutral+1)
    setAll(updatedNeutralClick + good + bad)
  }
  const badFeedback = () => {
    const updatedBadClick = bad + 1;
    setAverage(average-1)
    setBad(bad+1)
    setAll(updatedBadClick + good + neutral)
  }
  
  return (
    <div>
      <h1>give feedback</h1>
      <Button
        onClick={goodFeedback}
        text={"good"}
      />
      <Button
        onClick={neutralFeedback}
        text={"neutral"}
      />
      <Button
        onClick={badFeedback}
        text={"bad"}
      />
      <Statistics
        good={good}
        neutral={neutral}
        bad={bad}
        average={average}
        all={all}
      />
    </div>
  )
}

export default App

/* const App = () => {
  const course = {
    name1: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React', exercises: 10
      },
      {
        name: 'Using props to pass data', exercises: 7
      },
      {
        name: 'State of a component', exercises: 14
      }
    ]
  }

  return (
    <div>
      <Header course={course} />
      <Content content={course} />
      <Total total={course} />
    </div>
  )
}

//Rendering the name of the course
const Header = (props) => {
  console.log(props)
  return (
    <h1>{props.course.name1}</h1>
  )
}

//Rendering parts and numbers of the course
const Content = (props) => {
  return (
    <div>
      <Part part={props.content.parts[0]} />
      <Part part={props.content.parts[1]} />
      <Part part={props.content.parts[2]} />
    </div>
  )
}

//Rendering the total number of exercises
const Total = (props) => {
  return (
    <p>Number of exercises {props.total.parts[0].exercises + props.total.parts[1].exercises + props.total.parts[2].exercises}</p>
  )
}

const Part = (props) => {
  return (
    <p>
      {props.part.name} {props.part.exercises}
    </p>
  )
}

export default App */