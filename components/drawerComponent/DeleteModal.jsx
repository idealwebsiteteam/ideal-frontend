import React from 'react'
import { Modal } from 'antd'

export default function DeleteModal({ open, handleOk, handleCancel }) {
  return (
    <Modal title="" open={open} onOk={handleOk} onCancel={handleCancel}>
      <div className='flex  flex-col justify-center items-center'>
        <h2 className='text-2xl font-bold'>Are you sure to remove this address?</h2>
        <img src="/images/icons/trash-bin.png" alt="" className='w-[200px] h-[200px] mt-10 ' />
      </div>
    </Modal>
  )
}