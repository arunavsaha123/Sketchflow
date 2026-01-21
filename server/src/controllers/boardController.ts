import { Request, Response } from "express"
import Board from "../models/Board.js"


export const createBoard = async (req: Request, res: Response) => {
  const { title, ownerId } = req.body

  if (!title || !ownerId) {
    return res.status(400).json({ error: "title and ownerId required" })
  }

  const board = await Board.create({
    title,
    ownerId,
    content: null,
  })

  res.status(201).json(board)
}


export const getAllBoards = async (req: Request, res: Response) => {
  const { ownerId } = req.query

  if (!ownerId || typeof ownerId !== "string") {
    return res.status(400).json({ error: "ownerId query param required" })
  }

  const boards = await Board.find({ ownerId }).sort({ createdAt: -1 })
  res.json(boards)
}


export const getBoardById = async (req: Request, res: Response) => {
  const { ownerId } = req.query

  if (!ownerId || typeof ownerId !== "string") {
    return res.status(400).json({ error: "ownerId required" })
  }

  const board = await Board.findOne({
    _id: req.params.id,
    ownerId,
  })

  if (!board) {
    return res.status(404).json({ error: "Board not found" })
  }

  res.json(board)
}


export const updateBoardContent = async (req: Request, res: Response) => {
  const { ownerId } = req.query

  if (!ownerId || typeof ownerId !== "string") {
    return res.status(400).json({ error: "ownerId required" })
  }

  const board = await Board.findOneAndUpdate(
    {
      _id: req.params.id,
      ownerId,
    },
    { content: req.body.content },
    { new: true }
  )

  if (!board) {
    return res.status(404).json({ error: "Board not found" })
  }

  res.json(board)
}


export const deleteBoard = async (req: Request, res: Response) => {
  const { ownerId } = req.query

  if (!ownerId || typeof ownerId !== "string") {
    return res.status(400).json({ error: "ownerId required" })
  }

  const result = await Board.findOneAndDelete({
    _id: req.params.id,
    ownerId,
  })

  if (!result) {
    return res.status(404).json({ error: "Board not found" })
  }

  res.json({ success: true })
}
