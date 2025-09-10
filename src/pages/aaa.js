import React from 'react'

export default function Aaa() {
  return (
    <>
    <button onClick={() => {
      throw new Error('这是aaa页面一个错误 测试');
    }}>
      Click me
    </button>
    </>
  )
}
