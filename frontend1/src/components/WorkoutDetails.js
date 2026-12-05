import { useState } from 'react'
import { useWorkoutsContext } from '../hooks/useWorkoutsContext'
import { readApiResponse, workoutsUrl } from '../api'

// date fns
import formatDistanceToNow from 'date-fns/formatDistanceToNow'

const WorkoutDetails = ({ workout }) => {
  const { dispatch } = useWorkoutsContext()
  const [error, setError] = useState('')

  const handleClick = async () => {
    try {
      const response = await fetch(workoutsUrl(workout._id), {
        method: 'DELETE'
      })
      const json = await readApiResponse(response)

      if (!response.ok) {
        throw new Error(json.error || `Request failed with status ${response.status}`)
      }

      setError('')
      dispatch({type: 'DELETE_WORKOUT', payload: json})
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    <div className="workout-details">
      <h4>{workout.title}</h4>
      <p><strong>Name: </strong>{workout.firstName}</p>
      <p><strong>Last Name: </strong>{workout.lastName}</p>
      <p><strong>Phone: </strong>{workout.phone}</p>
      <p><strong>Course: </strong>{workout.course}</p>
      <p>{formatDistanceToNow(new Date(workout.createdAt), { addSuffix: true })}</p>
      <span className="material-symbols-outlined" onClick={handleClick}>delete</span>
      {error && <div className="error">{error}</div>}
    </div>
  )
}

export default WorkoutDetails