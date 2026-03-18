import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import Card from './Card'
import { fetchWeather } from '../../api';

type Props = {

}

export default function DailyForecast({}: Props) {
    const { data } = useSuspenseQuery({
    queryKey: ['weather'],
    queryFn: () => fetchWeather({lat: 37.7749, lon: -122.4194}),
  })

  return (
    <Card title="Daily Forecast">
        <div className= "flex flex-col gap-4">
            {data?.daily.map((day => (
                <div key={day.dt} className="flex justify-between">
                <p>DATE</p>
                <img 
                    className="size-8"
                    src={`https://openweathermap.org/img/wn/${day.weather[0].icon}`}
                    alt="Weather Icon"
                
                ></img>
                </div>
            
        ))}
        </div>
    </Card> 
  )
}  