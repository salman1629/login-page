import React, { type HTMLInputTypeAttribute } from 'react'


type InputWithLabelProps = {
    labelName:String,
    inputType:HTMLInputTypeAttribute,
}

function InputWithLabel(props:InputWithLabelProps) {

    const { labelName,inputType } = props
  return (
    <div className='flex flex-col gap-3'>
        <label className='text-[#906100]' >
            {labelName}
        </label>
        <input 
        className='border border-[#906100] rounded-lg p-2'
        type={inputType} />
    </div>
  )
}

export default InputWithLabel