'use client'

import axios from 'axios';
import { createContext, useContext, useEffect, useState } from 'react'
import { toast } from 'react-toastify';
const BASE_URL = process.env.NEXT_PUBLIC_URL;




const MailContext = createContext()


export const MailProvider = ({ children }) => {

    // states
    const [Compose, setCompose] = useState({

    });
    const [Mails, setMails] = useState([])
    const [emailList, setEmailList] = useState([])
    const [open, setOpen] = useState(false)
    const handleClickOpen = () => setOpen(true)
    const handleClose = () => setOpen(false)

    // onchange Function
    const ChangeFun = (e) => {
        setCompose({ ...Compose, [e.target.name]: e.target.value })
    }
    // console.log(Compose, "djnndjnd");


    console.log(Compose, "conetxt ")





   

    // const handleImageChange = async (e) => {
    //     const { name, files } = e.target
    //     const result = await Image.uploadImage({ image: files[0] })
    //     if (result.data.url) {
    //         setEditData(prev => ({
    //             ...prev,
    //             [name]: result.data.url
    //         }))
    //         if (formErrors[name]) {
    //             setFormErrors(prev => ({ ...prev, [name]: '' }))
    //         }
    //     }
    // }



    // post function
    const SendMail = async () => {
        console.log(Compose, "inside send")
        const token = sessionStorage.getItem("user_token");
        const headers = {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await axios.post(`${BASE_URL}/mail/send-email`, Compose, { headers });
            return response.data;
        } catch (error) {
            return error;
        }

    }
    // post function
    const GetMail = async () => {

        const token = sessionStorage.getItem("user_token");
        const headers = {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await axios.get(`${BASE_URL}/mail/inbox`, { headers });
            return response.data;
        } catch (error) {
            return error.response.data;
        }

    }

    // fetch 
    const [copyAlldata, setcopyAlldata] = useState([]);
    const fetchData = async () => {
        try {
            setMails([]);
            const response = await GetMail()
            // console.log(response, "fetchdata")
            // setMails(response?.data || [])
            if (response.success == false) {
                toast.error(response?.message)

                return
            }
            setMails(response?.data.sort((a, b) => new Date(b.date) - new Date(a.date)) || []);
            setcopyAlldata(response?.data.sort((a, b) => new Date(b.date) - new Date(a.date)) || []);


            console.log(response.data, "inside")

        } catch (error) {
            console.error('Error fetching mails:', error)
        }
    }

    // fetch sent mails

    const SentMails = async (type) => {

        const token = sessionStorage.getItem("user_token");
        const headers = {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await axios.get(`${BASE_URL}/mail/folders/${type}`, { headers });
            return response.data;
        } catch (error) {
            return error;
        }

    }

    // Move to Trash
    const MoveTrash = async (data) => {

        const token = sessionStorage.getItem("user_token");
        const headers = {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await axios.post(`${BASE_URL}/mail/move-to-trash`, data, { headers });
            return response.data;
        } catch (error) {
            return error;
        }

    }
    // Restore Email
    const RestoreMail = async (data) => {

        const token = sessionStorage.getItem("user_token");
        const headers = {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await axios.post(`${BASE_URL}/mail/restore-from-trash`, data, { headers });
            return response.data;
        } catch (error) {
            return error;
        }

    }

    // Delete Permanent Email
    const DeletePermanentMail = async (data) => {

        const token = sessionStorage.getItem("user_token");
        const headers = {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await axios.post(`${BASE_URL}/mail/delete-permanently`, data, { headers });
            return response.data;
        } catch (error) {
            return error;
        }

    }
    // Mark as seen
    const MarkSeen = async (data) => {

        const token = sessionStorage.getItem("user_token");
        const headers = {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await axios.post(`${BASE_URL}/mail/mark-as-read`, data, { headers });
            return response.data;
        } catch (error) {
            return error;
        }

    }



    // save as draft

    const SaveDraft = async (data) => {

        const token = sessionStorage.getItem("user_token");
        const headers = {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await axios.post(`${BASE_URL}/mail/save-draft`, Compose, { headers });
            return response.data;
        } catch (error) {
            return error;
        }

    }

    // 
    const SaveMail = async (data) => {

        const token = sessionStorage.getItem("user_token");
        const headers = {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await axios.post(`${BASE_URL}/mail/label`, data, { headers });
            return response.data;
        } catch (error) {
            return error;
        }

    }


    const getLabelbyMsgId = async (id) => {
        const token = sessionStorage.getItem("user_token");
        const headers = {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await axios.get(`${BASE_URL}/mail/label/${id}`, { headers });
            return response.data;
        } catch (error) {
            return error;
        }
    }

    const DeleteLabelbyMsgId = async (data) => {
        console.log(data, "delete");
        const token = sessionStorage.getItem("user_token");
        const headers = {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await axios.delete(`${BASE_URL}/mail/label`, {
                headers,
                data
            });
            return response.data;
        } catch (error) {
            return error;
        }
    };


    const [GetallLabel, setGetallLabel] = useState([]);
    const getAllLabel = async () => {
        const token = sessionStorage.getItem("user_token");
        const headers = {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await axios.get(`${BASE_URL}/mail/label`, { headers });
            return response.data;
        } catch (error) {
            return error;
        }
    }


    const fetchAllLabels = async () => {
        const response = await getAllLabel()
        setGetallLabel(response?.data);
    }


    const [isReply, setisReply] = useState(false)
    const [isForward, setisForward] = useState(false)

    const props = {
        SentMails,
        fetchData,
        Mails,
        Compose,
        setCompose,
        ChangeFun,
        setMails,
        emailList,
        setEmailList,
        open,
        handleClickOpen,
        handleClose,
        SendMail,
        GetMail,
        MoveTrash,
        RestoreMail,
        DeletePermanentMail,
        MarkSeen,
        SaveDraft,
        SaveMail,
        getLabelbyMsgId,
        DeleteLabelbyMsgId,
        fetchAllLabels,
        GetallLabel,
        setisReply,
        isReply,
        isForward,
        setisForward,
        copyAlldata
    }




    return (
        <MailContext.Provider value={props}>
            {children}
        </MailContext.Provider>
    )
}


export const useMail = () => useContext(MailContext)
