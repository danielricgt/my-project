import React from "react";
import { ReqResUserListResponse } from "../interfaces";

interface Props {
    user: ReqResUserListResponse;
  }


export const UserRow = ({ user }: Props) => {
    const { name, email } = user;
    return (
      <tr>
        <td>👤</td>
        <td> {name}</td>
        <td>{email} </td>
      </tr>
    );
  };