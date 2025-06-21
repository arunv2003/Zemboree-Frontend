import axios from "axios";
import { Search } from "lucide-react";

import React, { useState } from 'react'
const BASE_URL = process.env.NEXT_PUBLIC_URL;

let startDate = ""

// console.log(date, "sjd")
const AttendeesService = {

    getdate: async (date) => {
        startDate = date
    },

    Get: async () => {
        const token = sessionStorage.getItem("user_token");
        const headers = {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await axios.get(`${BASE_URL}/event-management/check-in`, { headers });
            return response.data;
        } catch (error) {
            return error;
        }
    },

    Post: async (formData) => {

        // console.log(formData);

        const token = sessionStorage.getItem("user_token");
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            };


            const response = await axios.post(`${BASE_URL}/event-management/check-in`, formData, { headers });


            return response.data;

        } catch (error) {
            return error;
        }
    },


    putData: async (id, EditData) => {
        const token = sessionStorage.getItem("user_token");

        try {

            const headers = {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            };
            const response = await axios.put(`${BASE_URL}/event-management/check-in/${id}`, EditData, { headers });

            return response.data;
        } catch (error) {
            return error;
        }
    },

    getbyid: async (id) => {
        const token = sessionStorage.getItem("user_token");
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            };
            const response = await axios.get(`${BASE_URL}/event-management/check-in/${id}`, { headers });
            return response.data;
        } catch (error) {
            return error;
        }
    },


    deleteData: async (id) => {
        const token = sessionStorage.getItem("user_token");
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
                //   'Content-Type': 'application/json',
            };

            const response = await axios.delete(`${BASE_URL}/event-management/check-in/${id}`, { headers });
            return response.data;

        } catch (error) {
            return error;
        }
    },




}
export default AttendeesService

