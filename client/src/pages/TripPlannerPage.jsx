import {useState, useEffect} from 'react';
import axios from 'axios';

function TripPlannerPage() {
    const [trips, setTrips] = useState([]);
    const [selectedTrip, setSelectedTrip] = useState(null);
    const [tripSchedule, setTripSchedule] = useState([]);
    const [newTitle, setNewTitle] = useState('');
    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem('token');

    //lay danh sach chuyen di cua user
    const fetchMyTrips = async () => {
        if(!token) return;
        try {
            const res = await axios.get('http://localhost:5000/api/trips/my-trips', {
                headers: {Authorization: `Bearer ${token}`}
            });
            setTrips(res.data.data);
            if(res.data.data.length > 0 && !selectedTrip) {
                loadTripDetail(res.data.data[0].id)
            }
        } catch (error) {
            console.error('Loi lay du lieu trips:',err)
        }
    };
    //lay chi tiet lich trinh cua mot chuyen di
    const loadTripDetail = async (tripId) => {
        try {
            const res = await axios.get(`http://localhost:5000/api/trips/${tripId}`);
            setSelectedTrip(res.data.trip);
            setTripSchedule(res.data.schedule);
        } catch(err) {
            console.error('Loi lay chi tiet trip:',err)
        }
    };

    useEffect(() => {
        fetchMyTrips();
    }, []);

    //xu ly tao chuyen di moi
    const handleCreateTrip = async (e) => {
        e.preventDefault();
        if(!newTitle.trim()) return;

        try {
            setLoading(true);
            await axios.post('http://localhost:5000/api/trips',
                {title: newTitle},
                {headers: {Authorization: `Bearer ${token}`}}
            );
            setNewTitle('');
            fetchMyTrips();
        } catch (error) {
            alert(err.response?.data?.message || 'Khong the tao chuyen di');
        } finally {
            setLoading(false);
        }
    };
    //gom nhom dia diem theo tung ngay
    //thieu bo sung sau
    

    if(!token) {
        return (
            <div>
                <p>Vui long dang nhap de bat dau len lich trinh chuyen di cua ban</p>
            </div>
        );
    }
    //tiep tuc code giao dien trang 
    return (<div>

    </div>)
}