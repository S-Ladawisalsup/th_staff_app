// Mock data for the UI mockup (fictional person). Replace with API data later.
const mockUser = {
  employeeId: 'EMP-650123',
  name: 'สมชาย ใจดี',
  nationalId: '1-1037-00123-45-6',
  birthDate: '1990-03-15',
  jobLine: 'สายงานการพยาบาล',
  department: 'แผนกผู้ป่วยใน',
  position: 'พยาบาลวิชาชีพชำนาญการ',
  phone: '081-234-5678',
  startDate: '2015-06-01',
  supervisor: {
    name: 'วิภาวรรณ รักษ์ดี',
    position: 'หัวหน้าพยาบาลแผนกผู้ป่วยใน',
  },
  father: { name: 'สมศักดิ์ ใจดี', nationalId: '3-1012-00456-78-1', phone: '089-111-2233' },
  mother: { name: 'สมศรี ใจดี', nationalId: '3-1012-00457-89-2', phone: '086-444-5566' },
  // Young children usually have no phone of their own: leave phone empty to show "-".
  children: [
    { name: 'ด.ญ. ใจใส ใจดี', birthDate: '2018-09-21', nationalId: '1-1037-01845-21-3', phone: '' },
    { name: 'ด.ช. ใจเย็น ใจดี', birthDate: '2021-04-02', nationalId: '1-1037-02210-34-7', phone: '' },
  ],
  unreadMail: 3,
  avatarUrl: `${import.meta.env.BASE_URL}avatar.svg`, // empty = show initials
}

export default mockUser
