import React, { Component } from 'react';

type Color = {
    color: string;
    tempColor: string;
};

export default class ChangeColor extends Component<object, Color> {
    constructor(props: object) {
        super(props);
        this.state = {
            color: "#000000",
            tempColor: "",
        };
    }

    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        this.setState({ tempColor: this.state.color });
    };

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ color: e.target.value });
    };

    render() {
        return (
            <div>
                <h2>Color: {this.state.tempColor ? this.state.tempColor : ""}</h2>
                <form action="" onSubmit={this.handleSubmit}>
                    <label>Màu sắc</label>
                    <br />
                    <input
                        type="color"
                        value={this.state.color}
                        onChange={this.handleChange}
                    />
                    <button type="submit">Submit</button>
                </form>
            </div>
        );
    }
}