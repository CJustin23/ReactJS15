import React, { Component } from 'react'

type PropsInfor = {
    posts: {
        id: number;
        title: string;
        content: string;
        author: string;
    }[];
};

export default class DetailPost extends Component<PropsInfor> {
  render() {
    return (
      <div>
            {this.props.posts.map((item, index)=>(
                <div>
                    <p><b>Id: {index+1}</b></p>
                    <p><b>Title: {item.title}</b></p>
                    <p><b>Content: {item.content}</b></p>
                    <p><b>author: {item.author}</b></p>
                    <hr />
                </div>
            ))}
      </div>
    )
  }
}