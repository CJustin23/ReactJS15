import React, { Component } from 'react'
import DetailPost from './DetailPost';
type List = {
    id: number,
    title: string,
    content: string,
    author: string,
}

type InitialState = {
    posts: List[]
}

export default class ListPost extends Component<object, InitialState> {
    constructor(props: object){
        super(props);
        this.state = {
            posts:[
                {
                    id: 1,
                    title: "1",
                    content:"1",
                    author:"1",
                },
                {
                    id: 2,
                    title: "2",
                    content:"2",
                    author:"2",
                },
                {
                    id: 3,
                    title: "3",
                    content:"3",
                    author:"3",
                },
            ]
        }
    }
  render() {
    return (
      <div>
        <h1>Danh sách </h1>
        <DetailPost posts = {this.state.posts}></DetailPost>
      </div>
    )
  }
}