import  React, { Component } from "react";
import projects from "../../projects";
import ProjectList from "../ProjectList/ProjectList";
import Toolbar from "../Toolbar/Toolbar";

export default class Portfolio extends Component {
    constructor(props) {
        super(props);

        this.state = {
            selected: "All"
        }
    }

    handleSelectFilter = (filter) => {
        this.setState({ selected: filter });
    }

    render() {
        const { selected } = this.state;
        const categories = ["All", ...new Set(projects.map(p => p.category))];
        const filteredProjects = selected === "All" 
        ? projects
        : projects.filter(p => p.category === selected);

        return (
            <div>
                <Toolbar
                    filters={categories}
                    selected={selected}
                    onSelectFilter={this.handleSelectFilter}
                />
                <ProjectList projects={filteredProjects} />
            </div>
        )
    }
}