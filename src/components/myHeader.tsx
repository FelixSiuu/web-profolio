import { Card, CardAction, CardAvatar, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from './ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from './ui/separator'
import AboutMe from './aboutMe'
import { Mail, Phone } from 'lucide-react'
import { avatarService, contactService } from '@/services/myInfo.service'


export default async function MyHeader() {
  const [contactResponse, avatarResponse] = await Promise.all([contactService.getContact().catch(() => null), avatarService.getAvatar().catch(() => null)])

  const contact = contactResponse?.isSuccess ? contactResponse.data : null
  const publicMap = contact?.publicMap
  const displayName = publicMap?.displayName && contact?.displayName ? contact.displayName : 'Siu Chi Fai'
  const phone = contact?.phone ?? ''
  const email = contact?.email ?? ''
  const showPhone = Boolean(publicMap?.phone && phone)
  const showEmail = Boolean(publicMap?.email && email)
  const avatarUrl = avatarResponse?.isSuccess ? avatarResponse.data.url : '/images/avatar_felixsiu.jpeg'

  return (
    <header>
      <Card>
        <CardHeader>
          {/* left column */}
          <CardTitle>{displayName}</CardTitle>
          <CardContent>
            <AboutMe />
          </CardContent>

          {/* right column */}
          <CardAvatar>
            <Avatar size="2xl">
              <AvatarImage src={avatarUrl} />
              <AvatarFallback>Felix</AvatarFallback>
            </Avatar>
          </CardAvatar>
          <CardAction className="hidden">
            <Button>Contact</Button>
          </CardAction>
        </CardHeader>

        {(showPhone || showEmail) && (
          <CardFooter>
            {showPhone && (
              <a href={`tel:${phone.replace(/\s+/g, '')}`}>
                <Phone className="inline-block h-4 w-4" /> {phone}
              </a>
            )}
            {showPhone && showEmail && <Separator orientation="vertical" className="mx-3" />}
            {showEmail && (
              <a href={`mailto:${email}`}>
                <Mail className="inline-block h-4 w-4" /> {email}
              </a>
            )}
          </CardFooter>
        )}
      </Card>
    </header>
  )
}
