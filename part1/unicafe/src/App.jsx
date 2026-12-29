import { useState } from 'react'

const StatisticLine = ({ text, value }) => (
  <tr>
    <td>{text}</td>
    <td>{value}</td>
  </tr>
)

const Statistics = ({ good, neutral, bad, total }) => {
  if (total === 0) {
    return (
      <p>No feedback given</p>
    )
  }
  return (
    <div>
      <h1>statistics</h1>

      <table>
        <tbody>
          <StatisticLine text="Good" value={good} />
          <StatisticLine text="Neutral" value={neutral} />
          <StatisticLine text="Bad" value={bad} />
          <StatisticLine text="All" value={total} />
          <StatisticLine text="Average" value={(good - bad) / total} />
          <StatisticLine text="Positive" value={`${100 * good / total} %`} />
        </tbody>
      </table>
    </div>
  )
}

const Button = ({ onClick, text }) => (
  <button onClick={onClick}>{text}</button>
)

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const [total, setTotal] = useState(0)

  const ratings = {
    good: good,
    neutral: neutral,
    bad: bad,
    total: total
  }

  const handleClick = ({ onClick, count }) => {
    onClick(count => count + 1)
    setTotal(total => total + 1)
  }

  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={() => handleClick({ onClick: setGood, count: good })} text='Good' />
      <Button onClick={() => handleClick({ onClick: setNeutral, count: neutral })} text='Neutral' />
      <Button onClick={() => handleClick({ onClick: setBad, count: bad })} text='Bad' />

      <Statistics {...ratings} />
    </div>
  )
}

export default App
