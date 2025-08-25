import React, { Component } from 'react';

type State = {
    progress: string;
    displayedProgress: string; 
};

export default class CompleteProcess extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            progress: "",
            displayedProgress: "",
        };
    }

    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        this.setState({ displayedProgress: this.state.progress }); 
    };

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ progress: e.target.value});
    };

    render() {
        return (
            <div>
                <form action="" onSubmit={this.handleSubmit}>
                    <h3>Tiến độ hoàn thành: {this.state.displayedProgress}%</h3>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={this.state.progress}
                        onChange={this.handleChange}
                    />
                    <br />
                    <button type="submit">Submit</button>
                </form>
              
            </div>
        );
    }
}