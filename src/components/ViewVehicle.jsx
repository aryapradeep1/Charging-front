import axios from "axios";
import React, { useEffect, useState } from "react";
import NaviBar from "./NaviBar";


const ViewVehicle = () => {

    const [vehicle, setVehicle] = useState([]);

    useEffect(() => {

        axios.post("http://localhost:3000/view-vehicle")
            .then((response) => {
                setVehicle(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }, []);

    return (
        <div>
<NaviBar/>
          

            <div className="container mt-5">

                <h2 className="text-center mb-4">
                    View Vehicle Charging Bookings
                </h2>

                <table className="table table-bordered table-striped table-hover">

                    <thead className="table-dark">
                        <tr>
                            <th>Sl No</th>
                            <th>Booking ID</th>
                            <th>Owner Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Vehicle Reg. No</th>
                            <th>Vehicle Brand</th>
                            <th>Vehicle Model</th>
                            <th>Battery (kWh)</th>
                            <th>Connector Type</th>
                            <th>Charging Date</th>
                            <th>Time Slot</th>
                            <th>Estimated Units</th>
                            <th>Charging Bay No</th>
                        </tr>
                    </thead>

                    <tbody>

                        {vehicle.map((value, index) => (

                            <tr key={value._id}>

                                <td>{index + 1}</td>
                                <td>{value.bookingId}</td>
                                <td>{value.ownerName}</td>
                                <td>{value.email}</td>
                                <td>{value.phone}</td>
                                <td>{value.vehicleRegistrationNumber}</td>
                                <td>{value.vehicleBrand}</td>
                                <td>{value.vehicleModel}</td>
                                <td>{value.batteryCapacity}</td>
                                <td>{value.connectorType}</td>
                                <td>{value.chargingDate}</td>
                                <td>{value.timeSlot}</td>
                                <td>{value.estimatedUnits}</td>
                                <td>{value.chargingBayNumber}</td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
};

export default ViewVehicle;