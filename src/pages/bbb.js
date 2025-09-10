import React from 'react'

export default function bbb() {
  return (
    <>
        <button onClick={() => {
            throw new Error('这是bbb页面一个错误 测试');
        }}>
            click me
        </button>
        <button onClick={() => {
            throw new Warning('这是bbb页面的一个警告 测试');
        }}>
            click me
        </button>
    </>
  )
}
