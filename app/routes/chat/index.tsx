import { useEffect, useRef, useState, type KeyboardEventHandler } from 'react'
import { data, href, redirect, useFetcher, useLoaderData } from 'react-router'
import { getMessageFake } from '~/ai/sendMessage'
import { createConversation, getMessages, saveMessage } from '~/database'
import { useAppLoaderData } from '~/hooks/useAppLoaderData'
import { userContext } from '~/session'
import type { Message } from '~/types'
import { useTopBar } from '~/widgets/TopBar'
import { ClientOnly } from 'remix-utils/client-only'
import { useRemoveChat } from '~/hooks/useRemoveChat'
import { ROUTES } from '~/routes'
import type { Route } from './+types'

export function meta() {
  return [
    { title: 'Chat - Confessional' },
    { name: 'description', content: 'Chat page' },
  ]
}

export const loader = async ({ params, context }: Route.LoaderArgs) => {
  const conversationId = params.id

  const user = context.get(userContext)

  if (!conversationId) {
    const { data: newConversation, error } = await createConversation({
      userId: user.id,
      title: 'Новая беседа',
    })

    if (error) {
      throw data(
        {
          error,
        },
        500,
      )
    }

    if (!newConversation?.id) {
      throw data({
        error: 'Не удалось создать тему',
      })
    }

    throw redirect(href(ROUTES.CHAT, { id: newConversation?.id }))
  }

  const { data: messages, error } = await getMessages({
    userId: user.id,
    conversationId,
  })

  if (error) {
    throw data(
      {
        error,
        conversationId,
      },
      { status: 500 },
    )
  }

  return data({
    conversationId,
    messages,
  })
}

export default function Chat() {
  const { conversationId, messages: initialMessages = [] } =
    useLoaderData<typeof loader>()

  const { user } = useAppLoaderData()

  const inputRef = useRef<HTMLTextAreaElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { setTitle, setBackTo } = useTopBar()

  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const fetcher = useFetcher<typeof action>()

  useRemoveChat({
    enabled: messages.length === 0,
    id: conversationId,
  })

  useEffect(() => {
    setMessages((prev) => {
      if (
        fetcher.data &&
        'assistantMessage' in fetcher.data &&
        fetcher.data.assistantMessage
      ) {
        return [...prev, fetcher.data.assistantMessage]
      }

      return prev
    })
  }, [fetcher.data])

  useEffect(() => {
    // Настраиваем TopBar для страницы чата
    setTitle('Чат с ИИ')
    setBackTo(ROUTES.INDEX)
  }, [])

  const handleKeyPress: KeyboardEventHandler<HTMLTextAreaElement> = (e) => {
    const inputValue = inputRef.current?.value?.trim()

    if (
      e.key === 'Enter' &&
      !e.shiftKey &&
      inputValue &&
      fetcher.state !== 'submitting' &&
      inputRef.current
    ) {
      e.preventDefault()

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          content: inputValue,
          isAssistant: false,
          conversationId,
          userId: user.id,
          createdAt: new Date().toISOString(),
        },
      ])

      inputRef.current.value = ''

      fetcher.submit(
        {
          message: inputValue,
        },
        {
          method: 'post',
        },
      )
    }
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Область сообщений */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 mt-8">
            <p className="text-lg">Добро пожаловать в чат!</p>
            <p className="text-sm mt-2">
              Начните диалог, отправив сообщение ниже.
            </p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isAssistant ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.isAssistant
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-800 border border-gray-200'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                <ClientOnly fallback={null}>
                  {() => (
                    <p
                      className={`text-xs mt-1 ${
                        message.isAssistant ? 'text-blue-100' : 'text-gray-500'
                      }`}
                    >
                      {new Date(message.createdAt).toLocaleTimeString('ru-RU', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  )}
                </ClientOnly>
              </div>
            </div>
          ))
        )}

        {fetcher.state === 'submitting' && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-800 border border-gray-200 px-4 py-2 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: '0.1s' }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: '0.2s' }}
                  ></div>
                </div>
                <span className="text-sm text-gray-500">Печатает...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Поле ввода */}

      <div className="bg-white border-t border-gray-200 px-4 py-3">
        <div className="flex items-start gap-2">
          <textarea
            name="message"
            ref={inputRef}
            onKeyDown={handleKeyPress}
            placeholder="Введите ваше сообщение..."
            className="flex-1 resize-none border field-sizing-content border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={1}
            disabled={fetcher.state === 'submitting'}
          />
        </div>
      </div>
    </div>
  )
}

export const action = async ({
  request,
  context,
  params,
}: Route.ActionArgs) => {
  const conversationId = params.id

  if (!conversationId) {
    throw data(
      {
        error: 'Чат не найден',
      },
      {
        status: 500,
      },
    )
  }

  const user = context.get(userContext)
  const formData = await request.formData()
  const message = (formData.get('message') as string | undefined)?.trim()

  if (!message) {
    throw data({ error: 'Сообщение не найдено' }, { status: 500 })
  }

  await saveMessage({
    userId: user.id,
    content: message,
    conversationId,
    isAssistant: false,
  })

  const aiMessage = getMessageFake()

  const { data: assistantMessage, error } = await saveMessage({
    userId: user.id,
    content: aiMessage,
    conversationId,
    isAssistant: true,
  })

  if (error) {
    throw data({ error: error }, { status: 500 })
  }

  return data({
    assistantMessage,
  })
}
