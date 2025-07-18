'use client'

import { useEffect, useState } from "react"
import { ComposeModal } from "./Compose"
import EmailPage from "./Email"
import { useMail } from "@/services/mail/MailService"


function Mailpage() {
    const { open, SaveMail,
        fetchAllLabels, GetallLabel,
        DeleteLabelbyMsgId, getLabelbyMsgId,
        handleClickOpen, MarkSeen, SaveDraft,
        SentMails, RestoreMail, DeletePermanentMail,
        MoveTrash, handleClose, SendMail,
        setCompose, setMails, fetchData,
        Compose,
        GetMail, Mails, ChangeFun, setisReply, isReply
        , isForward, setisForward, copyAlldata } = useMail();


    console.log(GetallLabel, "mailpage")

    useEffect(() => { fetchAllLabels() }, [])

    return (

        <div>
            {/* compose a mail */}
            <ComposeModal isForward={isForward} isReply={isReply} open={open} Compose={Compose} SaveDraft={SaveDraft} handleClose={handleClose} setCompose={setCompose} SendMail={SendMail} ChangeFun={ChangeFun} />

            {/* email page */}
            <EmailPage copyAlldata={copyAlldata} setisForward={setisForward} setisReply={setisReply} fetchAllLabels={fetchAllLabels} setCompose={setCompose} GetallLabel={GetallLabel} DeleteLabelbyMsgId={DeleteLabelbyMsgId} getLabelbyMsgId={getLabelbyMsgId} SaveMail={SaveMail} fetchData={fetchData} MarkSeen={MarkSeen} DeletePermanentMail={DeletePermanentMail} RestoreMail={RestoreMail} MoveTrash={MoveTrash} SentMails={SentMails} setMails={setMails} handleClickOpen={handleClickOpen} Mails={Mails} open={open} handleClose={handleClose} GetMail={GetMail} />
        </div>
    )
}

export default Mailpage
