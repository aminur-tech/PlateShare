import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import HomeLayout from '../Layouts/HomeLayout';
import AuthLayout from '../Layouts/AuthLayout';
import AvailableFoods from '../Pages/AvailableFoods/AvailableFoods';
import Error from '../Component/Error/Error';
import PrivateRoutes from './PrivateRoutes';
import FoodDetails from '../Component/Foods/FoodDetails';
import DashboardLayout from '../Layouts/DashboardLayout';
import Home from '../Pages/Home/Home';
import DashboardHome from '../Pages/Dashboard/DashboardHome';
import AddFood from '../Pages/Dashboard/AddFood';
import Login from '../Component/Auth/Login';
import SignUp from '../Component/Auth/SignUp';
import ManageMyFoods from '../Pages/Dashboard/ManageMyFoods';
import MyFoodRequest from '../Pages/Dashboard/MyFoodRequest';
import MyProfile from '../Pages/Dashboard/MyProfile';
import Volunteer from '../Pages/Volunteer/Volunteer';
import About from '../Pages/About/About';



export const router = createBrowserRouter([
    {
        path: '/',
        Component: HomeLayout,
        children: ([
            {
                path: '/',
                Component: Home,
                // loader: () => fetch('https://plate-share-server-cyan.vercel.app/featured-foods'),
                // HydrateFallback: Loading,
                errorElement: <Error></Error>
            },
            {
                path: '/available-foods',
                Component: AvailableFoods,
                // loader: () => fetch('https://plate-share-server-cyan.vercel.app/foods'),

                errorElement: <Error></Error>
            },
            {
                path: '/volunteer',
                Component: Volunteer,
            },
            {
                path: "/about",
                Component: About
            }
            ,
            {
                path: '/foods/:id',
                element: <FoodDetails></FoodDetails>,
                // loader: ({ params }) => fetch(`https://plate-share-server-cyan.vercel.app/foods/${params.id}`),
                // HydrateFallback: Loading,
                errorElement: <Error></Error>
            }
        ])
    },
    {
        Component: DashboardLayout,
        path: 'dashboard',
        errorElement: <Error></Error>,
        children: ([
            {
                path: 'home',
                Component: DashboardHome,

            },
            {
                path: 'add-food',
                element:
                    <PrivateRoutes>
                        <AddFood></AddFood>
                    </PrivateRoutes>

            },
            {
                path: 'manage-my-foods',
                element:
                    <PrivateRoutes>
                        <ManageMyFoods></ManageMyFoods>
                    </PrivateRoutes>
            },
            {
                path: 'my-food-request',
                element:
                    <PrivateRoutes>
                        <MyFoodRequest></MyFoodRequest>
                    </PrivateRoutes>
            },
            {
                path: 'my-profile',
                element:
                    <PrivateRoutes>
                        <MyProfile />
                    </PrivateRoutes>
            },
        ])
    },
    {
        path: '/auth',
        Component: AuthLayout,
        children: ([
            {
                path: '/auth/login',
                Component: Login
            },
            {
                path: '/auth/signup',
                Component: SignUp
            }
        ])
    }
])
