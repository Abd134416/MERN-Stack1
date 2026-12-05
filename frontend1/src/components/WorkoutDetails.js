import { useWorkoutsContext } from '../hooks/useWorkoutsContext'
import { workoutsUrl } from '../api'

// date fns
import formatDistanceToNow from 'date-fns/formatDistanceToNow'

const WorkoutDetails = ({ workout }) => {
  const { dispatch } = useWorkoutsContext()

  const handleClick = async () => {
    const response = await fetch(workoutsUrl(workout._id), {
      method: 'DELETE'
    })
    const json = await response.json()

    if (response.ok) {
      dispatch({type: 'DELETE_WORKOUT', payload: json})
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
    </div>
  )
}

export default WorkoutDetails