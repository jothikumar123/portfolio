import { Coffee, Layers, Leaf, Shield, Database, Network, Atom, FileCode2, Layout, Table2, GitBranch, Github, Package, Send, Code2, Wrench, KeyRound, Braces, Cpu, Server, Search, ListOrdered, Workflow, Boxes, Zap } from 'lucide-react'

export const skillGroups = [
  { title: 'Languages & Core Java', items: [
    ['Java', Coffee], ['JavaScript', FileCode2], ['SQL', Table2], ['OOP', Boxes], ['Collections Framework', ListOrdered],
    ['Exception Handling', Shield], ['Multithreading', Cpu], ['Java 8 · Lambda · Stream API', Zap] ] },
  { title: 'Backend & Frameworks', items: [
    ['Spring Boot', Leaf], ['Spring MVC', Server], ['Spring Data JPA', Layers], ['Hibernate ORM', Database], ['JDBC', Database], ['Java Servlets', Server], ['RESTful APIs', Network] ] },
  { title: 'Frontend', items: [
    ['React.js', Atom], ['JSX · Props · State · Hooks', Braces], ['JavaScript ES6+', FileCode2], ['Fetch API · Async/Await', Workflow], ['HTML5', Code2], ['CSS3', Layout] ] },
  { title: 'Database', items: [
    ['MySQL', Database], ['SQL Queries', Table2], ['Joins', Table2], ['Subqueries', Table2], ['CRUD Operations', Database] ] },
  { title: 'API Concepts & Security', items: [
    ['Pagination', ListOrdered], ['Sorting', ListOrdered], ['Search & Filtering', Search], ['Validation', Shield], ['Spring Security', Shield], ['JWT Auth', KeyRound] ] },
  { title: 'Tools', items: [
    ['Eclipse', Wrench], ['VS Code', Code2], ['MySQL Workbench', Database], ['Maven', Package], ['Git', GitBranch], ['GitHub', Github], ['Postman', Send] ] },
]
